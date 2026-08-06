package monitor

import (
	"sentinel-agent/models"

	"github.com/shirou/gopsutil/v4/mem"
)

func MemoryUsage() (models.MemoryInfo, error) {

	vm, err := mem.VirtualMemory()

	if err != nil {
		return models.MemoryInfo{}, err
	}

	return models.MemoryInfo{
		Total: vm.Total,
		Used: vm.Used,
		Free: vm.Free,
		UsedPercent: vm.UsedPercent,
	}, nil
}