package com.vitor.backend.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.vitor.backend.dto.SpeechResponse;
import com.vitor.backend.service.SpeechService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/speech")
@RequiredArgsConstructor
public class SpeechController {

    private final SpeechService speechService;

    @PostMapping(
            value = "/transcrever",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<SpeechResponse> transcrever(
            @RequestParam("audio") MultipartFile audio
    ) throws Exception {

        String texto = speechService.transcrever(audio);

        return ResponseEntity.ok(
                new SpeechResponse(texto)
        );
    }
}