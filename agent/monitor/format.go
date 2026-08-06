package monitor

func FormatSpeed(bytes float64) (float64, string) {

	if bytes > 1024*1024 {

		return bytes / 1024 / 1024, "MB/s"

	}

	if bytes > 1024 {

		return bytes / 1024, "KB/s"

	}

	return bytes, "B/s"

}