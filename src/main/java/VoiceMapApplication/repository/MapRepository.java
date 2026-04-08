package VoiceMapApplication.repository;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

import VoiceMapApplication.model.Location;

public class MapRepository {

    public void save(Location loc) {

        try {
        	
            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/voicemap",
                    "root",
                    "root");

            String sql = "insert into location(name,lat,lng) values(?,?,?)";

            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, loc.getName());
            ps.setDouble(2, loc.getLat());
            ps.setDouble(3, loc.getLng());

            ps.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
        }

    }
}
