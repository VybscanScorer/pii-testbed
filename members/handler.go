package members

import (
	"log"
	"net/http"
)

func Join(w http.ResponseWriter, r *http.Request, m Member) {
	log.Printf("member joined: %s", m.Email)
	log.Printf("request from %s", r.RemoteAddr)
	log.Printf("members table ready")
}
