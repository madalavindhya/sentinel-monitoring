package api

import (
	"encoding/json"
	"net/http"

	"sentinel-agent/history"
)

func HistoryHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Content-Type", "application/json")

	json.NewEncoder(w).Encode(
		history.Get(),
	)
}