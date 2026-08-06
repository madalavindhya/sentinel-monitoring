package api

import (
	"encoding/json"
	"net/http"

	"sentinel-agent/collector"
)

func SystemHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Content-Type", "application/json")

	json.NewEncoder(w).Encode(

		collector.GetLatest(),

	)

}