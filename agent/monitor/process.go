package monitor

import (
	"sort"
	
    "strings"
	"github.com/shirou/gopsutil/v4/process"

	"sentinel-agent/models"
)

func GetProcesses() ([]models.ProcessInfo, error) {

	procs, err := process.Processes()

	if err != nil {
		return nil, err
	}

	var list []models.ProcessInfo

	for _, p := range procs {

		name, _ := p.Name()

		exe, _ := p.Exe()

		statusList, _ := p.Status()

		status := ""

		if len(statusList) > 0 {
    		status = strings.Join(statusList, ", ")
	}

		username, _ := p.Username()

		cpuPercent, _ := p.CPUPercent()

		memPercent, _ := p.MemoryPercent()

		ppid, _ := p.Ppid()

		threads, _ := p.NumThreads()

		createTime, _ := p.CreateTime()

		cmdline, _ := p.Cmdline()

		memInfo, _ := p.MemoryInfo()

		rss := uint64(0)
		vms := uint64(0)

		if memInfo != nil {
		
			rss = memInfo.RSS
		
			vms = memInfo.VMS
		}

		list = append(list, models.ProcessInfo{
			PID:           p.Pid,
			PPID:          ppid,
			Name:          name,
			Executable:    exe,
			Status:        status,
			Username:      username,
			CPUPercent:    cpuPercent,
			MemoryRSS:     rss,
			MemoryPercent: memPercent,
			Threads:       threads,
			CreateTime:    createTime,
			CommandLine: cmdline,
			MemoryVMS: vms,
		})
	}

	sort.Slice(list, func(i, j int) bool {
		return list[i].CPUPercent > list[j].CPUPercent
	})

	return list, nil
}