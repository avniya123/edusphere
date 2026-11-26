# syntax=docker/dockerfile:1.7
#
# EduSphere local AI service (backend/ai_service.py) and RAG index builder.
# Build context: ./backend   (see backend/.dockerignore)
#
#   docker build -t edusphere-ai:local backend
#   docker build -t edusphere-ai:local --build-arg INSTALL_OCR=1 backend   # + Tesseract tel/hin for --ocr
#
# Base image choice: the PyTorch cu128 wheel ships its own CUDA 12.8 runtime, cuBLAS and cuDNN as
# pip packages (nvidia-*-cu12), so an nvidia/cuda base would only duplicate ~3 GB of libraries.
# The host GPU driver (>= 570 for CUDA 12.8) is injected at run time by the NVIDIA Container
# Toolkit, triggered by the compose GPU reservation and the NVIDIA_* variables below.
# python:3.11 slim (Debian bookworm, glibc 2.36) satisfies the wheel's manylinux_2_28 tag.

ARG PYTHON_IMAGE=python:3.11.17-slim-bookworm
FROM ${PYTHON_IMAGE}

ARG TORCH_VERSION=2.11.0
ARG TORCH_INDEX_URL=https://download.pytorch.org/whl/cu128
ARG INSTALL_OCR=0

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    HF_HOME=/home/app/.cache/huggingface \
    NVIDIA_VISIBLE_DEVICES=all \
    NVIDIA_DRIVER_CAPABILITIES=compute,utility \
    EDUSPHERE_AI_HOST=0.0.0.0 \
    EDUSPHERE_AI_PORT=8000

# Optional OCR toolchain for `build_rag_index.py --ocr` (legacy-font Telugu/Hindi PDFs).
RUN if [ "$INSTALL_OCR" = "1" ]; then \
      apt-get update \
      && apt-get install -y --no-install-recommends tesseract-ocr tesseract-ocr-tel tesseract-ocr-hin \
      && rm -rf /var/lib/apt/lists/*; \
    fi

# UID 1000 matches the first user on most Linux hosts and the `node` user of the web image,
# so both containers can share the ./data bind mount.
RUN useradd --create-home --uid 1000 --shell /usr/sbin/nologin app

WORKDIR /app

# torch first, from the CUDA index, so sentence-transformers does not pull the CPU wheel.
RUN pip install "torch==${TORCH_VERSION}" --index-url "${TORCH_INDEX_URL}"

COPY requirements-ai.txt /app/backend/requirements-ai.txt
RUN pip install -r /app/backend/requirements-ai.txt \
    && if [ "$INSTALL_OCR" = "1" ]; then pip install "pytesseract>=0.3.10" "pillow>=10.0"; fi

# Code lives at /app/backend so edusphere_ai.config.ROOT_DIR resolves to /app and the default
# paths (/app/data/rag-index, /app/data/rag-source/curriculum.json, "/app/data/state-syllabus") line up
# with the compose mounts.
COPY --chown=app:app . /app/backend

RUN mkdir -p /app/data/rag-index /app/data/rag-source "${HF_HOME}" \
    && chown -R app:app /app/data /home/app/.cache

USER app

EXPOSE 8000

# Health probing is configured in docker-compose.yml (python urllib against /health) so the
# one-shot index-builder container that reuses this image is not probed.
CMD ["python", "backend/ai_service.py"]
