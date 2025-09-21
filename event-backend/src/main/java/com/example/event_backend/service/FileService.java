package com.example.event_backend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;

@Service
public class FileService {

    private final String uploadDir = "uploads";

    public FileService() throws IOException {
        Files.createDirectories(Paths.get(uploadDir));
    }

    public String store(MultipartFile file, String filename) throws IOException {
        String path = uploadDir + File.separator + filename;
        file.transferTo(new File(path));
        return filename; // return filename to store in DB
    }

    public Resource loadAsResource(String filename) {
        return new FileSystemResource(uploadDir + File.separator + filename);
    }

    public void delete(String filename) {
        File file = new File(uploadDir + File.separator + filename);
        if (file.exists()) file.delete();
    }
}
