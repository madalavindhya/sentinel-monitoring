package monitor

import (
	"sentinel-agent/models"

	"github.com/shirou/gopsutil/v4/host"
)

func LoggedUsers() ([]models.LoggedUser, error) {

	users, err := host.Users()

	if err != nil {
		return nil, err
	}

	result := make([]models.LoggedUser, 0, len(users))

	for _, u := range users {

		result = append(result, models.LoggedUser{

			User: u.User,

			Terminal: u.Terminal,

			Host: u.Host,

		})

	}

	return result, nil
}