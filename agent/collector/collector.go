package collector

import (
	"sync"
	"time"

	"sentinel-agent/models"
	"sentinel-agent/monitor"
	"sentinel-agent/history"
)

var (
	mu     sync.RWMutex
	latest models.SystemInfo
)

func Start() {
	go func() {
		for {
			update()
			time.Sleep(time.Second)
		}
	}()
}

func update() {
	hostInfo, _ := monitor.HostInfo()
	cpuUsage, _ := monitor.CPUUsage()
	memInfo, _ := monitor.MemoryUsage()
	diskInfo, _ := monitor.DiskUsage()
	networkInfo, _ := monitor.NetworkUsage()
	users, _ := monitor.LoggedUsers()

	mu.Lock()
	latest = models.SystemInfo{
		Hostname:        hostInfo.Hostname,
		OS:              hostInfo.OS,
		Platform:        hostInfo.Platform,
		PlatformVersion: hostInfo.PlatformVersion,
		KernelVersion:   hostInfo.KernelVersion,
		KernelArch:      hostInfo.KernelArch,
		Uptime:          hostInfo.Uptime,
		BootTime:        hostInfo.BootTime,

		CPU:             cpuUsage,
		Memory:          memInfo,
		Disk:            diskInfo,
		Network:         networkInfo,
		LoggedInUsers:   users,
	}
	history.Add(
		cpuUsage,
		memInfo.UsedPercent,
		networkInfo.UploadSpeed,
		networkInfo.DownloadSpeed,
	)
	mu.Unlock()
}

func GetLatest() models.SystemInfo {
	mu.RLock()
	defer mu.RUnlock()
	return latest
}