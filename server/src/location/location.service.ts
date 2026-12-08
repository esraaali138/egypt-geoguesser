import { Injectable, NotFoundException } from '@nestjs/common';
import { Location } from './location.type';

const TEMP_IMAGE = 'https://www.worldhistory.org/uploads/images/14216.jpg';

@Injectable()
export class LocationService {
  private locations: Location[] = [
    {
      id: 1,
      name: 'قلعة صلاح الدين',
      governorate: 'القاهرة',
      imageUrl: TEMP_IMAGE,
      lat: 30.0287,
      lng: 31.2599,
    },
    {
      id: 2,
      name: 'قلعة قايتباي',
      governorate: 'الإسكندرية',
      imageUrl: TEMP_IMAGE,
      lat: 31.214,
      lng: 29.8856,
    },
    {
      id: 3,
      name: 'معبد فيلة',
      governorate: 'أسوان',
      imageUrl: TEMP_IMAGE,
      lat: 24.0255,
      lng: 32.8844,
    },
    {
      id: 4,
      name: 'قلعة قايتباي',
      governorate: 'الإسكندرية',
      imageUrl: TEMP_IMAGE,
      lat: 31.214,
      lng: 29.8856,
    },
    {
      id: 5,
      name: 'معبد فيلة',
      governorate: 'أسوان',
      imageUrl: TEMP_IMAGE,
      lat: 24.0255,
      lng: 32.8844,
    },
    {
      id: 6,
      name: 'معبد الكرنك',
      governorate: 'الأقصر',
      imageUrl: TEMP_IMAGE,
      lat: 25.7188,
      lng: 32.6573,
    },
  ];

  getRandom() {
    const index = Math.floor(Math.random() * this.locations.length);
    const location = this.locations[index];

    return {
      id: location.id,
      imageUrl: location.imageUrl,
    };
  }

  findById(id: number) {
    const location = this.locations.find((l) => l.id == id);
    if (!location) {
      throw new NotFoundException('Location not found');
    }
    return location;
  }
}
