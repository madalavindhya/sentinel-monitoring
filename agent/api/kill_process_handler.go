package api

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"sentinel-agent/monitor"
)

func KillProcessHandler(w http.ResponseWriter, r *http.Request) {

	if r.Method != http.MethodPost {

		http.Error(w, "Only POST allowed", http.StatusMethodNotAllowed)

		return
	}

	path := strings.TrimPrefix(r.URL.Path, "/api/processes/")

	parts := strings.Split(path, "/")

	if len(parts) != 2 || parts[1] != "kill" {

		http.NotFound(w, r)

		return
	}

	pid64, err := strconv.ParseInt(parts[0], 10, 32)

	if err != nil {

		http.Error(w, "Invalid PID", http.StatusBadRequest)

		return
	}

	err = monitor.KillProcess(int32(pid64))

	if err != nil {

		http.Error(w, err.Error(), http.StatusInternalServerError)

		return
	}

	json.NewEncoder(w).Encode(map[string]string{

		"message": "Process killed successfully",

	})
}