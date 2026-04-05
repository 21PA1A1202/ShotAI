# Use a minimal Python image
FROM python:3.10-slim

# Set workdir inside container
WORKDIR /app

# Copy requirements and install first (cache efficient)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Run app with Uvicorn (FastAPI production server)
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "5000", "--reload"]
