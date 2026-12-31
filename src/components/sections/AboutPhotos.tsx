import { CaptionedPhoto } from "@/components/CaptionedPhoto";
import aboutApron from "@/assets/about-apron.jpg";
import aboutBike from "@/assets/about-bike.jpg";
import aboutPortrait from "@/assets/about-portrait.jpg";

/**
 * Три фото Сергія: секція O mnie на головній і сторінка /about. Усі квадратні: велике на дві
 * колонки рівне двом малим із проміжком. Місце в розкладці задає `className`.
 * `enter`: фото стоять на першому екрані й виходять разом із ним (PageMotion).
 */
export function AboutPhotos({
  className = "",
  enter = false,
}: {
  className?: string;
  enter?: boolean;
}) {
  return (
    <div
      {...(enter ? { "data-enter-children": "" } : { "data-reveal-children": "" })}
      className={`grid max-w-reading grid-cols-3 gap-3 self-start md:gap-4 lg:w-full lg:max-w-none ${className}`}
    >
      <CaptionedPhoto
        image={aboutPortrait}
        alt="Serhii Orlenko w okularach i niebieskiej bandanie"
        caption="Serhii Orlenko"
        sizes="(min-width: 90rem) 27rem, (min-width: 64rem) 30vw, (min-width: 48rem) 24rem, 64vw"
        className="col-span-2 row-span-2"
      />
      <CaptionedPhoto
        image={aboutApron}
        alt="Serhii w żółtym fartuchu je deser przy drewnianym stoliku"
        caption="Z lodami"
        sizes="(min-width: 90rem) 13rem, (min-width: 64rem) 15vw, (min-width: 48rem) 12rem, 31vw"
      />
      <CaptionedPhoto
        image={aboutBike}
        alt="Serhii w kasku rowerowym na pomoście nad wodą"
        caption="Na rowerze"
        sizes="(min-width: 90rem) 13rem, (min-width: 64rem) 15vw, (min-width: 48rem) 12rem, 31vw"
      />
    </div>
  );
}
