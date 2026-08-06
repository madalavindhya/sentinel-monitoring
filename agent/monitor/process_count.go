package monitor

import "github.com/shirou/gopsutil/v4/process"

func ProcessCount() (int, error) {

	p, err := process.Processes()

	if err != nil {

		return 0, err

	}

	return len(p), nil
}