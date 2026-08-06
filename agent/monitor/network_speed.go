package monitor

import (
	"sync"
	"time"
	"strings"
	psnet "github.com/shirou/gopsutil/v4/net"
)

var (
	previousSent uint64
	previousRecv uint64
	previousTime time.Time
	initialized  bool
	mu           sync.Mutex
)

func NetworkSpeed() (uint64, uint64, float64, float64, error) {

	

	mu.Lock()
	defer mu.Unlock()

	counters, err := psnet.IOCounters(true)
	if err != nil {
		return 0, 0, 0, 0, err
	}

	if len(counters) == 0 {
		return 0, 0, 0, 0, nil
	}

	var currentSent uint64
var currentRecv uint64

for _, c := range counters {

	// Skip loopback
	if c.Name == "Loopback Pseudo-Interface 1" || c.Name == "lo" {
		continue
	}

	// Skip inactive adapters
	if c.BytesSent == 0 && c.BytesRecv == 0 {
		continue
	}

	// Skip virtual adapters
	if strings.Contains(c.Name, "vEthernet") ||
		strings.Contains(c.Name, "Hyper-V") ||
		strings.Contains(c.Name, "VMware") ||
		strings.Contains(c.Name, "VirtualBox") ||
		strings.Contains(c.Name, "Docker") {
		continue
	}

	currentSent += c.BytesSent
	currentRecv += c.BytesRecv
}

	now := time.Now()

	if !initialized {

		previousSent = currentSent
		previousRecv = currentRecv
		previousTime = now
		initialized = true

		return currentSent, currentRecv, 0, 0, nil
	}

	elapsed := now.Sub(previousTime).Seconds()

	if elapsed <= 0 {
		elapsed = 1
	}

	upload := float64(currentSent-previousSent) / elapsed
	download := float64(currentRecv-previousRecv) / elapsed

	previousSent = currentSent
	previousRecv = currentRecv
	previousTime = now

	return currentSent, currentRecv, upload, download, nil
}