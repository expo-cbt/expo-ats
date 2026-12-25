# Go/golang API Routes Setup

```sh
winget install -e --id GoLang.Go    # install
winget upgrade -e --id GoLang.Go    # update
go version
```

```sh
go install github.com/swaggo/swag/cmd/swag@latest

go mod init expo-ats
go get github.com/swaggo/http-swagger/v2
go get -u github.com/swaggo/swag

go mod tidy
```

```sh
pnpm add swagger-ui-react
pnpm add -D @types/swagger-ui-react
```

```ts
// ~/next.config.ts

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: { goRoutes: true },
}

export default nextConfig
```

```go
// ~/lib/golang/cmd/api/main.go
package main

// @title Expo ATS API
// @version 1.0
// @description API documentation for Expo ATS
// @host localhost:8080
// @BasePath /api
```

```go
// ~/app/api/users/route.go
package main

import (
  "encoding/json"
  "net/http"
)

// Handler godoc
// @Summary List users
// @Success 200 {array} string
// @Router /api [get]
func GET(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(map[string]string{"message": "Hello from Go!"})
}
```

```ts
// ~/app/api/route.ts
import { NextResponse } from "next/server";
import swaggerDocument from "@/docs/swagger.json";

export async function GET() {
  return NextResponse.json(swaggerDocument);
}
```

```tsx
// ~/app/swagger/page.tsx
"use client";

import "swagger-ui-react/swagger-ui.css";
import SwaggerUI from "swagger-ui-react";

export default function SwaggerPage() {
  return (
    <SwaggerUI url="/api" />
  );
}
```

```sh
& "$(go env GOPATH)\bin\swag.exe" init -g lib/golang/cmd/api/main.go --parseInternal --output lib/golang/docs
pnpm dev

pnpm add -D concurrently nodemon
```

```json
{
  "scripts": {
    "dev": "concurrently \"pnpm dev:app\" \"pnpm swag:watch\"",
    "dev:app": "next dev",
    "swag": "go run github.com/swaggo/swag/cmd/swag@v1.16.4 init -g lib/golang/cmd/api/main.go --parseInternal --output lib/golang/docs",
    "swag:watch": "nodemon --watch app/api --watch lib/golang --ext go --ignore lib/golang/docs --exec \"pnpm swag\""
    "swag:watch": "nodemon --watch lib/golang --ext go --ignore lib/golang/docs --exec \"pnpm swag\"",

  }
}
```

## Debug

```go
package route

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestGET(t *testing.T) {
	t.Chdir("../../..") // project root, so data/users.json resolves

	req := httptest.NewRequest(http.MethodGet, "/api/users", nil)
	res := httptest.NewRecorder()

	GET(res, req)

	t.Log(res.Code, res.Body.String())
}
```

```sh
go test -v ./app/api/users
```
