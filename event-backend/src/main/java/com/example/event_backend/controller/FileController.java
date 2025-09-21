package com.example.event_backend.controller;


import org.springframework.web.bind.annotation.*;
import com.example.event_backend.service.FileService;
import org.springframework.http.ResponseEntity;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.MediaType;
import org.springframework.http.HttpHeaders;
import org.springframework.data.mongodb.gridfs.GridFsResource;
import java.io.IOException;

@RestController
@RequestMapping("/api/files")
public class FileController {
    private final FileService fileService;
    public FileController(FileService fileService) { this.fileService = fileService; }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFile(@PathVariable String id) throws IOException {
        GridFsResource res = fileService.getFile(id);
        if (res == null) return ResponseEntity.notFound().build();
        InputStreamResource isr = new InputStreamResource(res.getInputStream());
        MediaType media = MediaType.APPLICATION_OCTET_STREAM;
        String contentType = res.getContentType();
        if (contentType != null) {
            try { media = MediaType.parseMediaType(contentType); } catch (Exception ignored) {}
        }
        return ResponseEntity.ok()
                .contentType(media)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + res.getFilename() + "\"")
                .body(isr);
    }
}
