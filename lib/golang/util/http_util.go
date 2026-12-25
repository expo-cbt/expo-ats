package util

import (
	"encoding/json"
	"log"
	"net/http"
	"strconv"

	"expo-ats/lib/golang/dto"
)

func HttpResponse(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)

	if err := json.NewEncoder(w).Encode(data); err != nil {
		log.Printf("encode response: %v", err)
	}
}

func HttpDataResponse[T any](w http.ResponseWriter, status int, data T) {
	HttpResponse(w, status, dto.ApiResponse[T]{Success: true, Data: data})
}

func HttpErrorResponse(w http.ResponseWriter, status int, message string) {
	HttpResponse(w, status, dto.ApiResponse[any]{Error: message})
}

func PathIdToInt(w http.ResponseWriter, r *http.Request) (int, bool) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		HttpErrorResponse(w, http.StatusBadRequest, "Invalid ID")
		return 0, false
	}
	return id, true
}

func LoadDataReady(w http.ResponseWriter, load func() error, name string) bool {
	if err := load(); err != nil {
		log.Printf("load %s: %v", name, err)
		HttpErrorResponse(w, http.StatusInternalServerError, "Failed to read "+name)
		return false
	}
	return true
}
