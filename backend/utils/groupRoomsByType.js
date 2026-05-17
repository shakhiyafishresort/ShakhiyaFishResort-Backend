const groupRoomsByType = (rooms) => {
  const grouped = {};

  rooms.forEach((room) => {
    const typeName = room.roomType.name;

    if (!grouped[typeName]) {
      grouped[typeName] = {
        roomType: room.roomType,
        rooms: [],
      };
    }

    grouped[typeName].rooms.push(room);
  });

  return Object.values(grouped);
};

module.exports = groupRoomsByType;