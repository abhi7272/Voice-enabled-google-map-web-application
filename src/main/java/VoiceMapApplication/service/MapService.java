	package VoiceMapApplication.service;
	
	import org.springframework.stereotype.Service;
	
	import VoiceMapApplication.model.Location;
	import VoiceMapApplication.repository.MapRepository;
	
	@Service
	public class MapService {
	
	    MapRepository repo = new MapRepository();
	
	    public void saveLocation(Location loc) {
	        repo.save(loc);
	    }
	
	}
		