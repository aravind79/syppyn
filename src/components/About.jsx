import banner from '../assets/banner.png';

const About = () => (
    <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
                        <img src={banner} alt="About Brand" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                            <h3 className="text-white text-3xl font-bold">Crafted from Nature.</h3>
                        </div>
                    </div>
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-4xl font-bold text-brand-primary mb-6">Experience the Pure Essence of Fruit</h2>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                        At SYPPYN, we believe that the best flavors come directly from nature. Our journey began with a simple mission: to capture the authentic taste of fresh fruits in a bottle, without compromising on quality or health.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-purple-100 rounded-lg text-brand-primary font-bold text-xl">01</div>
                            <div>
                                <h4 className="font-bold text-gray-800">Sustainably Sourced</h4>
                                <p className="text-sm text-gray-600">We partner directly with farmers.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-green-100 rounded-lg text-green-700 font-bold text-xl">02</div>
                            <div>
                                <h4 className="font-bold text-gray-800">Cold Pressed</h4>
                                <p className="text-sm text-gray-600">Retaining maximum nutrients.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default About;
