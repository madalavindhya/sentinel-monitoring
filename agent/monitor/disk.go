package monitor

import (
	"sentinel-agent/models"

	"github.com/shirou/gopsutil/v4/disk"
)

func DiskUsage() (models.DiskInfo, error) {

	usage, err := disk.Usage("/")

	if err != nil {
		usage, err = disk.Usage("C:\\")
		if err != nil {
			return models.DiskInfo{}, err
		}
	}

	return models.DiskInfo{
		Total: usage.Total,
		Used: usage.Used,
		Free: usage.Free,
		UsedPercent: usage.UsedPercent,
	}, nil
}