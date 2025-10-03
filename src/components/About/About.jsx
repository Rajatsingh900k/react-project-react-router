import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVX2aKdLOOWEThXjqrpgpohMsgRXmW8c-hAA&s"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                          React development is driven by passionate developers who focus on building fast, scalable, and user-friendly web applications with clean code and modern practices.
                      </p>
                      <p className="mt-4 text-gray-600">
                            React development is carried out by passionate developers who thrive on creating dynamic and interactive user interfaces. 
                            With its component-based architecture, React allows them to build applications that are not only efficient but also highly maintainable and scalable.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}