package main

import (
	"log"
	"net/http"

	"github.com/rs/cors"
	"sentinel-agent/api"
	"sentinel-agent/collector"
)

func main() {

	collector.Start()

	mux := http.NewServeMux()

	mux.HandleFunc("/api/system", api.SystemHandler)
	mux.HandleFunc("/api/history", api.HistoryHandler)
	mux.HandleFunc("/api/processes", api.ProcessHandler)
	mux.HandleFunc("/api/processes/count", api.ProcessCountHandler)
	mux.HandleFunc("/api/processes/top/cpu", api.TopCPUHandler)
	mux.HandleFunc("/api/processes/top/memory", api.TopMemoryHandler)
	mux.HandleFunc("/api/processes/", api.KillProcessHandler)


	log.Println("Sentinel Agent Running on :8080")

	c := cors.New(cors.Options{
    	AllowedOrigins: []string{"http://localhost:5173"},
    	AllowedMethods: []string{"GET", "POST", "OPTIONS"},
    	AllowedHeaders: []string{"*"},
	})


	log.Fatal(http.ListenAndServe(":8080", c.Handler(mux)))

}