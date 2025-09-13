import { Button } from "@/components/ui/button";
import { ChevronRight } from 'lucide-react';

const videos = [
  { src: 'https://streamable.com/e/30d0ux', title: 'A Special Invitation' },
  { src: 'https://streamable.com/e/323yfb', title: 'Event Advertisement' },
];

const SideBySideVideos = ({ registrationLink }: { registrationLink: string }) => {
  return (
    <section id="highlights" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Messages & Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div key={index}>
              <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-2xl border-4 border-yellow-500/80">
                <iframe
                  src={video.src}
                  frameBorder="0"
                  width="100%"
                  height="100%"
                  allowFullScreen
                  title={video.title}
                ></iframe>
              </div>
              <p className="text-lg text-slate-300 mt-4">{video.title}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <a href={registrationLink} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold">
              I Want to Be There!
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SideBySideVideos;