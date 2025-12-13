package com.roomservice.rooms.service;

import com.roomservice.rooms.data.Room;
import com.roomservice.rooms.data.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    // ADD ROOM
    public Room addRoom(Room room) {
        System.out.println("Adding room: " + room.getRoomNumber());
        return roomRepository.save(room);
    }

    // UPDATE ROOM
    public Room updateRoom(Long id, Room data) {
        Room room = roomRepository.findById(id).orElse(null);
        if (room == null) {
            System.out.println("Room not found!");
            return null;
        }

        room.setRoomNumber(data.getRoomNumber());
        room.setType(data.getType());
        room.setPrice(data.getPrice());
        room.setStatus(data.getStatus());
        room.setDescription(data.getDescription());
        room.setImages(data.getImages()); // update images

        System.out.println("Room updated: " + id);
        return roomRepository.save(room);
    }

    // DELETE ROOM
    public boolean deleteRoom(Long id) {
        if (roomRepository.existsById(id)) {
            roomRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // GET ROOM BY ID
    public Room getRoomById(Long id) {
        return roomRepository.findById(id).orElse(null);
    }

    // GET ALL ROOMS
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

}

