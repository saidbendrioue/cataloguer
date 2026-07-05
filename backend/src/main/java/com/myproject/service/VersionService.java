package com.myproject.service;

import com.myproject.dto.VersionDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class VersionService {

    private final String version;
    private final String build;

    public VersionService(
            @Value("${app.version}") String version,
            @Value("${app.build}") String build) {
        this.version = version;
        this.build = build;
    }

    public VersionDto getVersion() {
        return new VersionDto(version, build);
    }
}
