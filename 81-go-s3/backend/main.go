// Files: a net/http API that stores uploads in S3 (aws-sdk-go-v2) on a MinIO endpoint, and serves
// them back.
package main

import (
	"context"
	"io"
	"net/http"
	"os"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/feature/s3/manager"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

const bucket = "user-files"

type server struct {
	client *s3.Client
}

func newClient(ctx context.Context) *s3.Client {
	cfg, _ := config.LoadDefaultConfig(ctx)
	return s3.NewFromConfig(cfg, func(o *s3.Options) {
		o.BaseEndpoint = aws.String(os.Getenv("S3_ENDPOINT"))
		o.UsePathStyle = true
	})
}

// upload streams the request body to the bucket through the transfer manager.
func (s *server) upload(w http.ResponseWriter, r *http.Request) {
	up := manager.NewUploader(s.client)
	_, err := up.Upload(r.Context(), &s3.PutObjectInput{
		Bucket: aws.String(bucket),
		Key:    aws.String(r.URL.Query().Get("name")),
		Body:   r.Body,
	})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	w.WriteHeader(http.StatusCreated)
}

// download reads the object back.
func (s *server) download(w http.ResponseWriter, r *http.Request) {
	in := &s3.GetObjectInput{Bucket: aws.String(bucket), Key: aws.String(r.PathValue("name"))}
	out, err := s.client.GetObject(r.Context(), in)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	defer out.Body.Close()
	_, _ = io.Copy(w, out.Body)
}

func main() {
	s := &server{client: newClient(context.Background())}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/files", s.upload)
	mux.HandleFunc("GET /api/files/{name}", s.download)
	_ = http.ListenAndServe(":8080", mux)
}
