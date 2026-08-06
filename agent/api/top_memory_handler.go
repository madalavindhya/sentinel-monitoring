package api

import (
	"encoding/json"
	"net/http"
	"strconv"

	"sentinel-agent/monitor"
)

func TopMemoryHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Content-Type", "application/json")

	limit := 10

	if value := r.URL.Query().Get("limit"); value != "" {

		if l, err := strconv.Atoi(value); err == nil && l > 0 {
			limit = l
		}

	}

	processes, err := monitor.TopMemoryProcesses(limit)

	if err != nil {

		http.Error(w, err.Error(), http.StatusInternalServerError)

		return
	}

	json.NewEncoder(w).Encode(processes)
}