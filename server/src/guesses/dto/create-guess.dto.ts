import { IsInt, IsPositive, IsLatitude, IsLongitude } from 'class-validator';

export class CreateGuessDto {
  @IsInt()
  @IsPositive()
  locationId: number;

  @IsLatitude()
  lat: number;

  @IsLongitude()
  lng: number;
}
