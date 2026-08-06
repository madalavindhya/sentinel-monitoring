package monitor

const MaxHistory = 60

var UploadHistory []float64

var DownloadHistory []float64

func AddNetworkHistory(up, down float64) {

	UploadHistory = append(UploadHistory, up)

	DownloadHistory = append(DownloadHistory, down)

	if len(UploadHistory) > MaxHistory {

		UploadHistory = UploadHistory[1:]

	}

	if len(DownloadHistory) > MaxHistory {

		DownloadHistory = DownloadHistory[1:]

	}

}