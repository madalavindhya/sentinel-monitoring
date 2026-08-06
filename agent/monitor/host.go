package monitor

import "github.com/shirou/gopsutil/v4/host"

func HostInfo() (*host.InfoStat, error) {
	return host.Info()
}