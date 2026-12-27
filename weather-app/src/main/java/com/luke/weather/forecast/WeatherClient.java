package com.luke.weather.forecast;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class WeatherClient {
    
    private final RestClient restClient = RestClient.create();

    public String getIss(){
        return restClient.get()
        .uri("https://api.wheretheiss.at/v1/satellites/25544")
        .retrieve()
        .body(String.class);
    }
}
