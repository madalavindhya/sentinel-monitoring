package monitor

import "sentinel-agent/models"

func TopCPUProcesses(limit int) ([]models.ProcessInfo, error) {

	processes, err := GetProcesses()
	if err != nil {
		return nil, err
	}

	if len(processes) < limit {
		return processes, nil
	}

	return processes[:limit], nil
}