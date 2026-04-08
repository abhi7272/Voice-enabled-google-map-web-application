package VoiceMapApplication.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import VoiceMapApplication.model.Location;
import VoiceMapApplication.service.MapService;

@RestController
@RequestMapping("/map")
public class MapController {

    @Autowired
    MapService service;

    @PostMapping("/save")
    public String saveLocation(@RequestBody Location loc) {

        service.saveLocation(loc);

        return "Location Saved";
    }

}