package api

import (
	"encoding/json"
	"net/http"

	"sentinel-agent/monitor"
)

func ProcessHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Content-Type", "application/json")

	processes, err := monitor.GetProcesses()

	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(processes)
}


