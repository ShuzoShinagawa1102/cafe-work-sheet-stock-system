"""トマリギ デモAPI のビュー。

DBは使わず、mock_data/stores.json を読み込んで返す。
"""

import json
from functools import lru_cache
from pathlib import Path

from rest_framework.decorators import api_view
from rest_framework.response import Response

MOCK_DATA_DIR = Path(__file__).resolve().parent / "mock_data"
STORES_FILE = MOCK_DATA_DIR / "stores.json"


@lru_cache(maxsize=1)
def _load_stores():
    """店舗モックデータを読み込む（プロセス内でキャッシュ）。"""
    with STORES_FILE.open(encoding="utf-8") as f:
        return json.load(f)


def _get_stores():
    # lru_cache の結果（list）をそのまま外部で変更されないようコピーして返す
    return list(_load_stores())


@api_view(["GET"])
def store_list(request):
    """全店舗の一覧を返す。"""
    return Response(_get_stores())


@api_view(["GET"])
def store_detail(request, store_id):
    """指定IDの店舗詳細を返す。"""
    for store in _get_stores():
        if store["id"] == store_id:
            return Response(store)
    return Response({"detail": "店舗が見つかりませんでした。"}, status=404)


@api_view(["GET"])
def store_search(request):
    """条件に一致する店舗を返す。

    クエリパラメータ（すべて任意）:
      - q:          店舗名 / エリア / 雰囲気 / 設備 への部分一致
      - duration:   滞在時間（分）。maxStayMinutes 以内の店舗を対象
      - atmosphere: 雰囲気タグ完全一致
      - feature:    設備タグ完全一致
      - available:  "true" の場合、今すぐ作業利用できる店舗のみ
    """
    q = (request.query_params.get("q") or "").strip().lower()
    duration = request.query_params.get("duration")
    atmosphere = request.query_params.get("atmosphere")
    feature = request.query_params.get("feature")
    available = request.query_params.get("available")

    results = _get_stores()

    if q:
        def matches_keyword(store):
            haystack = [
                store.get("name", ""),
                store.get("area", ""),
                *store.get("atmosphere", []),
                *store.get("features", []),
            ]
            return any(q in str(value).lower() for value in haystack)

        results = [s for s in results if matches_keyword(s)]

    if duration:
        try:
            minutes = int(duration)
            results = [s for s in results if s.get("maxStayMinutes", 0) >= minutes]
        except ValueError:
            pass

    if atmosphere:
        results = [s for s in results if atmosphere in s.get("atmosphere", [])]

    if feature:
        results = [s for s in results if feature in s.get("features", [])]

    if available is not None and available.lower() == "true":
        results = [
            s
            for s in results
            if s.get("isWorkAvailable") and s.get("availableSeats", 0) > 0
        ]

    return Response(results)


@api_view(["GET"])
def current_pass(request):
    """現在の利用中パスを返す。

    デモではサーバー側では常に「利用中パスなし」を返す。
    実際のパス管理はフロントエンドの localStorage で行う。
    """
    return Response({"pass": None})
