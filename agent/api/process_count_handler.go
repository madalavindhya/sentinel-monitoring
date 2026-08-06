package api

import (
	"encoding/json"
	"net/http"

	"sentinel-agent/monitor"
)

func ProcessCountHandler(w http.ResponseWriter, r *http.Request) {

	count, err := monitor.ProcessCount()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(map[string]int{
		"count": count,
	})
}