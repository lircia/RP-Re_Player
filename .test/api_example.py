#!/usr/bin/env python3
"""Example client for the Re Player /api/v1 API.

Only the Python standard library is required.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


SITES = {
    "reins": "https://rp.reins.cyou",
    "ccwu": "https://rp.rein.ccwu.cc",
}
DEFAULT_SITE = "reins"
KEY_ENV = "RP_API_KEY"


def resolve_domain(value: str) -> str:
    value = value.strip().rstrip("/")
    alias = value.lower()
    if alias in SITES:
        return SITES[alias]
    if value.startswith(("http://", "https://")):
        return value
    if "." in value and not value.startswith(("/", "-")):
        return f"https://{value}"
    raise ValueError(f"Unknown domain {value!r}; use reins, ccwu, or a full https:// URL.")


def build_url(domain: str, path: str, params: dict[str, str] | None = None) -> str:
    url = f"{domain.rstrip('/')}{path}"
    if params:
        query = urlencode({key: value for key, value in params.items() if value})
        if query:
            url = f"{url}?{query}"
    return url


def request_json(
    method: str,
    url: str,
    key: str,
    payload: dict[str, Any] | None = None,
    timeout: float = 30.0,
) -> tuple[int, Any]:
    headers = {
        "Accept": "application/json",
        "Authorization": f"Bearer {key}",
        "User-Agent": "rp-api-example/1.0",
    }
    data = None
    if payload is not None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        headers["Content-Type"] = "application/json; charset=utf-8"

    request = Request(url, data=data, headers=headers, method=method)
    try:
        with urlopen(request, timeout=timeout) as response:
            raw = response.read().decode("utf-8", errors="replace")
            status = response.status
    except HTTPError as error:
        raw = error.read().decode("utf-8", errors="replace")
        status = error.code
    except URLError as error:
        raise RuntimeError(f"Cannot reach {url}: {error.reason}") from error

    try:
        body = json.loads(raw) if raw else {}
    except json.JSONDecodeError:
        body = {"raw": raw}
    return status, body


def perform(
    args: argparse.Namespace,
    method: str,
    path: str,
    params: dict[str, str] | None = None,
    payload: dict[str, Any] | None = None,
) -> Any | None:
    url = build_url(args.domain, path, params)
    status, body = request_json(method, url, args.key, payload=payload, timeout=args.timeout)
    if status >= 400:
        print(f"HTTP {status}: {error_text(body)}", file=sys.stderr)
        return None
    return body


def error_text(body: Any) -> str:
    if isinstance(body, dict):
        error = body.get("error")
        if error:
            return str(error)
        raw = body.get("raw")
        if isinstance(raw, str):
            text = raw.strip()
            if not text:
                return "empty response body"
            if text.startswith("<"):
                return "non-JSON response from server"
            return text if len(text) <= 240 else f"{text[:240]}..."
        return json.dumps(body, ensure_ascii=False)
    return str(body)


def print_json(value: Any) -> None:
    print(json.dumps(value, ensure_ascii=False, indent=2))


def target_params(args: argparse.Namespace) -> dict[str, str]:
    if args.path:
        return {"path": args.path}
    if args.id:
        return {"id": args.id}
    return {"name": args.name}


def command_list(args: argparse.Namespace) -> int:
    body = perform(args, "GET", "/api/v1/list")
    if body is None:
        return 1
    if args.json:
        print_json(body)
        return 0
    for name in body.get("names", []):
        print(name)
    return 0


def command_view(args: argparse.Namespace) -> int:
    body = perform(args, "GET", "/api/v1/view", params=target_params(args))
    if body is None:
        return 1
    print_json(body)
    return 0


def command_delete(args: argparse.Namespace) -> int:
    params = target_params(args)
    if not args.yes:
        field, value = next(iter(params.items()))
        answer = input(f"Delete {field}={value} from {args.domain}? [y/N] ")
        if answer.strip().lower() not in {"y", "yes"}:
            print("Cancelled.", file=sys.stderr)
            return 1

    body = perform(args, "DELETE", "/api/v1/delete", payload=params)
    if body is None:
        return 1
    print_json(body)
    return 0


def command_add(args: argparse.Namespace) -> int:
    payload: dict[str, Any] = {
        "folder": args.folder,
        "name": args.name,
        "url": args.url,
        "kind": args.kind,
    }
    optional = {
        "description": args.description,
        "poster": args.poster,
        "sub": args.sub,
        "h5Player": args.h5_player,
        "lrc": args.lrc,
        "lrc2": args.lrc2,
    }
    payload.update({key: value for key, value in optional.items() if value is not None})
    if args.embedded_multi:
        payload["embeddedMulti"] = True

    body = perform(args, "POST", "/api/v1/add", payload=payload)
    if body is None:
        return 1
    print_json(body)
    return 0


def add_common_options(parser: argparse.ArgumentParser) -> None:
    parser.add_argument(
        "--domain",
        default=DEFAULT_SITE,
        help="reins, ccwu, or a full https:// URL (default: reins)",
    )
    parser.add_argument("--key", help=f"one API key; prefer the {KEY_ENV} environment variable")
    parser.add_argument("--timeout", type=float, default=30.0, help="request timeout in seconds")
    parser.add_argument("--json", action="store_true", help="print the full JSON response")


def add_target_options(parser: argparse.ArgumentParser) -> None:
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--path", help="mount path, e.g. /root/movies/movie.mp4")
    target.add_argument("--id", help="mount id")
    target.add_argument("--name", help="mounted filename")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Re Player /api/v1 example client",
        epilog="Sites: reins=https://rp.reins.cyou  ccwu=https://rp.rein.ccwu.cc",
    )
    common = argparse.ArgumentParser(add_help=False)
    add_common_options(common)
    subparsers = parser.add_subparsers(dest="command", required=True)

    list_parser = subparsers.add_parser("list", parents=[common], help="list mounted filenames")
    list_parser.set_defaults(handler=command_list)

    view_parser = subparsers.add_parser("view", parents=[common], help="show one mount")
    add_target_options(view_parser)
    view_parser.set_defaults(handler=command_view)

    delete_parser = subparsers.add_parser("delete", parents=[common], help="delete one mount")
    add_target_options(delete_parser)
    delete_parser.add_argument("--yes", action="store_true", help="skip the confirmation prompt")
    delete_parser.set_defaults(handler=command_delete)

    add_parser = subparsers.add_parser("add", parents=[common], help="add a mount")
    add_parser.add_argument("--folder", default="/root", help="target folder (default: /root)")
    add_parser.add_argument("--name", required=True, help="filename shown in the library")
    add_parser.add_argument("--url", required=True, help="public HTTP(S) media URL")
    add_parser.add_argument(
        "--kind",
        choices=["video", "audio", "image", "file"],
        default="video",
        help="media kind (default: video)",
    )
    add_parser.add_argument("--description", help="Markdown description for kind=file")
    add_parser.add_argument("--poster", help="poster image URL")
    add_parser.add_argument("--sub", help="ASS subtitle URL for video")
    add_parser.add_argument("--embedded-multi", action="store_true", help="enable H5-difficult mode")
    add_parser.add_argument(
        "--h5-player",
        choices=["playsvideo", "movi", "select"],
        help="H5 player backend",
    )
    add_parser.add_argument("--lrc", help="LRC lyrics URL for audio")
    add_parser.add_argument("--lrc2", help="second-language LRC URL for audio")
    add_parser.set_defaults(handler=command_add)

    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        args.domain = resolve_domain(args.domain)
    except ValueError as error:
        parser.error(str(error))

    key = (args.key or os.environ.get(KEY_ENV, "")).strip()
    if not key:
        parser.error(f"API key required via --key or the {KEY_ENV} environment variable.")
    if "," in key:
        parser.error("Use one key per request, not the comma-separated API variable value.")
    args.key = key

    try:
        return args.handler(args)
    except RuntimeError as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
