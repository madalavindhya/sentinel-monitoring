package monitor

import (
	"sentinel-agent/models"

	"github.com/shirou/gopsutil/v4/cpu"
	"github.com/shirou/gopsutil/v4/disk"
	"github.com/shirou/gopsutil/v4/host"
	"github.com/shirou/gopsutil/v4/mem"
)

func GetSystemInfo() (*models.SystemInfo, error) {

	h, err := host.Info()
	if err != nil {
		return nil, err
	}

	vm, err := mem.VirtualMemory()
	if err != nil {
		return nil, err
	}

	du, err := disk.Usage("/")
	if err != nil {
		// Windows fallback
		du, err = disk.Usage("C:\\")
		if err != nil {
			return nil, err
		}
	}

	cpuPercent, err := cpu.Percent(0, false)
	if err != nil {
		return nil, err
	}

	info := &models.SystemInfo{

		Hostname: h.Hostname,

		OS: h.OS,

		Platform: h.Platform,

		Uptime: h.Uptime,

		CPU: cpuPercent[0],

		Memory: models.MemoryInfo{

			Total: vm.Total,

			Used: vm.Used,

			Free: vm.Free,

			UsedPercent: vm.UsedPercent,
		},

		Disk: models.DiskInfo{

			Total: du.Total,

			Used: du.Used,

			Free: du.Free,

			UsedPercent: du.UsedPercent,
		},
	}

	return info, nil
}