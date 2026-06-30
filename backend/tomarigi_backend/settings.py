"""
Django settings for tomarigi_backend project.

DBを使わないデモ用の最小構成。
"""

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# デモ用なので固定キー（本番では環境変数から読み込むこと）
SECRET_KEY = "django-insecure-tomarigi-demo-key-do-not-use-in-production"

DEBUG = True

ALLOWED_HOSTS = ["*"]


INSTALLED_APPS = [
    "django.contrib.contenttypes",
    "django.contrib.staticfiles",
    "corsheaders",
    "rest_framework",
    "api",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
]

ROOT_URLCONF = "tomarigi_backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [],
        },
    },
]

WSGI_APPLICATION = "tomarigi_backend.wsgi.application"
ASGI_APPLICATION = "tomarigi_backend.asgi.application"

# DBは使わない（デモ用）
DATABASES = {}

LANGUAGE_CODE = "ja"
TIME_ZONE = "Asia/Tokyo"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# CORS設定: ReactフロントエンドからAPIを呼べるようにする
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
CORS_ALLOW_ALL_ORIGINS = True

REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": [
        "rest_framework.renderers.JSONRenderer",
    ],
    # DBや認証を使わないデモ構成のため、認証・権限クラスを無効化する
    "DEFAULT_AUTHENTICATION_CLASSES": [],
    "DEFAULT_PERMISSION_CLASSES": [],
    "UNAUTHENTICATED_USER": None,
}
