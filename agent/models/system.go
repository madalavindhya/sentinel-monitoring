package models

type MemoryInfo struct {
	Total       uint64  `json:"total"`
	Used        uint64  `json:"used"`
	Free        uint64  `json:"free"`
	UsedPercent float64 `json:"usedPercent"`
}

type DiskInfo struct {
	Total       uint64  `json:"total"`
	Used        uint64  `json:"used"`
	Free        uint64  `json:"free"`
	UsedPercent float64 `json:"usedPercent"`
}

type LoggedUser struct {
	User     string `json:"user"`
	Terminal string `json:"terminal"`
	Host     string `json:"host"`
}


type NetworkInterface struct {
	Name string   `json:"name"`
	MAC  string   `json:"mac"`
	IPs  []string `json:"ips"`
}

type NetworkStats struct {

	BytesSent uint64 `json:"bytesSent"`

	BytesRecv uint64 `json:"bytesRecv"`

	PacketsSent uint64 `json:"packetsSent"`

	PacketsRecv uint64 `json:"packetsRecv"`

	UploadSpeed float64 `json:"uploadSpeed"`

	DownloadSpeed float64 `json:"downloadSpeed"`

	UploadUnit string `json:"uploadUnit"`

	DownloadUnit string `json:"downloadUnit"`

	Interfaces []NetworkInterface `json:"interfaces"`
}


type SystemInfo struct {

	Hostname string `json:"hostname"`

	OS string `json:"os"`

	Platform string `json:"platform"`

	PlatformVersion string `json:"platformVersion"`

	KernelVersion string `json:"kernelVersion"`

	KernelArch string `json:"kernelArch"`

	Uptime uint64 `json:"uptime"`

	BootTime uint64 `json:"bootTime"`

	CPU float64 `json:"cpu"`

	Memory MemoryInfo `json:"memory"`

	Disk DiskInfo `json:"disk"`

	Network NetworkStats `json:"network"`

	LoggedInUsers []LoggedUser `json:"loggedInUsers"`
}