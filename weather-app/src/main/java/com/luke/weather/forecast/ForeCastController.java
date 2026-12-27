package com.luke.weather.forecast;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ForeCastController {
    
    private final WeatherClient weatherClient;

    public ForeCastController(WeatherClient weatherClient){
        this.weatherClient = weatherClient;

    }

    @GetMapping("/hello")
    public String Hello(){
        return(weatherClient.getIss());
        
    }    
}
