package history

import "sync"

const MaxHistory = 60

type History struct {
	CPU      []float64 `json:"cpu"`
	Memory   []float64 `json:"memory"`
	Upload   []float64 `json:"upload"`
	Download []float64 `json:"download"`
}

var (
	mu   sync.RWMutex
	data = History{
		CPU:      []float64{},
		Memory:   []float64{},
		Upload:   []float64{},
		Download: []float64{},
	}
)

func appendValue(slice []float64, value float64) []float64 {
	slice = append(slice, value)

	if len(slice) > MaxHistory {
		slice = slice[1:]
	}

	return slice
}

func Add(cpu, memory, upload, download float64) {

	mu.Lock()
	defer mu.Unlock()

	data.CPU = appendValue(data.CPU, cpu)
	data.Memory = appendValue(data.Memory, memory)
	data.Upload = appendValue(data.Upload, upload)
	data.Download = appendValue(data.Download, download)
}

func Get() History {

	mu.RLock()
	defer mu.RUnlock()

	return History{
		CPU:      append([]float64(nil), data.CPU...),
		Memory:   append([]float64(nil), data.Memory...),
		Upload:   append([]float64(nil), data.Upload...),
		Download: append([]float64(nil), data.Download...),
	}
}