package com.luke.weather.forecast;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class WeatherClient {
    
    private final RestClient restClient = RestClient.create();

    // testing
    public String getIss(){
        return restClient.get()
        .uri("https://api.wheretheiss.at/v1/satellites/25544")
        .retrieve()
        .body(String.class);
    }

    public String getWeather(double lat, double lon){
        return restClient.get()
        .uri("https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,wind_speed_10m",
        lat, lon)
        .retrieve()
        .body(String.class);
    }


}
