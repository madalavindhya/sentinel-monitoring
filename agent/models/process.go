package models

type ProcessInfo struct {

	PID int32 `json:"pid"`

	PPID int32 `json:"ppid"`

	Name string `json:"name"`

	Executable string `json:"executable"`

	CommandLine string `json:"commandLine"`

	Status string `json:"status"`

	Username string `json:"username"`

	CPUPercent float64 `json:"cpuPercent"`

	MemoryRSS uint64 `json:"memoryRSS"`

	MemoryVMS uint64 `json:"memoryVMS"`

	MemoryPercent float32 `json:"memoryPercent"`

	Threads int32 `json:"threads"`

	CreateTime int64 `json:"createTime"`
}