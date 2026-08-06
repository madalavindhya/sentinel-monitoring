package monitor

import (
	"sort"

	"sentinel-agent/models"
)

func TopMemoryProcesses(limit int) ([]models.ProcessInfo, error) {

	processes, err := GetProcesses()
	if err != nil {
		return nil, err
	}

	sort.Slice(processes, func(i, j int) bool {
		return processes[i].MemoryRSS > processes[j].MemoryRSS
	})

	if len(processes) < limit {
		return processes, nil
	}

	return processes[:limit], nil
}