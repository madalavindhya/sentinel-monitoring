package monitor

import "github.com/shirou/gopsutil/v4/cpu"

func CPUUsage() (float64, error) {
	values, err := cpu.Percent(0, false)
	if err != nil {
		return 0, err
	}
	if len(values) == 0 {
		return 0, nil
	}
	return values[0], nil
}