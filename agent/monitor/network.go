package monitor

import (
	"net"

	"sentinel-agent/models"
)

func NetworkUsage() (models.NetworkStats, error) {

	var result models.NetworkStats

	// Get live network statistics
	sent, recv, upload, download, err := NetworkSpeed()
	if err != nil {
		return result, err
	}

	result.BytesSent = sent
	result.BytesRecv = recv

	uploadValue, uploadUnit := FormatSpeed(upload)
	downloadValue, downloadUnit := FormatSpeed(download)

	result.UploadSpeed = uploadValue
	result.DownloadSpeed = downloadValue

	result.UploadUnit = uploadUnit
	result.DownloadUnit = downloadUnit

	// Save history for graphs
	AddNetworkHistory(
		result.UploadSpeed,
		result.DownloadSpeed,
	)

	// Get network interfaces
	interfaces, err := net.Interfaces()
	if err != nil {
		return result, err
	}

	for _, iface := range interfaces {

		var ips []string

		addresses, _ := iface.Addrs()

		for _, addr := range addresses {

			switch v := addr.(type) {

			case *net.IPNet:
				if ipv4 := v.IP.To4(); ipv4 != nil {
					ips = append(ips, ipv4.String())
				}

			case *net.IPAddr:
				if ipv4 := v.IP.To4(); ipv4 != nil {
					ips = append(ips, ipv4.String())
				}
			}
		}

		result.Interfaces = append(result.Interfaces, models.NetworkInterface{
			Name: iface.Name,
			MAC:  iface.HardwareAddr.String(),
			IPs:  ips,
		})
	}

	return result, nil
}