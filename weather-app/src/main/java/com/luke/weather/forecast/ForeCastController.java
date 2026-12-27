package com.luke.weather.forecast;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ForeCastController {
    
    private final WeatherClient weatherClient;

    public ForeCastController(WeatherClient weatherClient){
        this.weatherClient = weatherClient;

    }

    @GetMapping("/api/weather")
    public String getWeather(@RequestParam("lat") double lat, @RequestParam("lon") double lon){
        return(weatherClient.getWeather(lat, lon));
        
    }    
}
