"use client";

import * as React from "react";
import Image from "next/image";
import { EDITORIAL_CLIENT_REVIEWS } from "@/features/editorial/data/editorial-data";

export function EditorialClients() {
  return (
    <section className="editorial-c-space my-20">
      <h3 className="editorial-head-text">Hear from My Clients</h3>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {EDITORIAL_CLIENT_REVIEWS.map((item) => (
          <div
            key={item.id}
            className="bg-editorial-elevated/50 col-span-1 rounded-lg p-5 md:p-10"
          >
            <div>
              <p className="text-editorial-text-800 font-light">
                {item.review}
              </p>

              <div className="mt-7 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
                <div className="flex gap-3">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <p className="text-editorial-text-800 font-semibold">
                      {item.name}
                    </p>
                    <p className="text-editorial-text-500 text-sm font-light md:text-base">
                      {item.position}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Image
                      key={index}
                      src="/editorial/assets/star.png"
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
