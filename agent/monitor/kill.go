package monitor

import "github.com/shirou/gopsutil/v4/process"

func KillProcess(pid int32) error {

	p, err := process.NewProcess(pid)
	if err != nil {
		return err
	}

	return p.Kill()
}