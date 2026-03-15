import { Button } from "@/components/ui/button";
import Link from "next/link";
import { feature, featurs, step } from "./data/data";
import { CheckCircle, LogIn } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SignInButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <>
      {/* herosection */}
      <section className="py-16">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-center font-black text-5xl">
            AI-Powered Document Analysis for <br />{" "}
            <span>
              <h2 className="text-blue-400">Teams</h2>
            </span>
          </h2>
          <p className="py-4 text-center text-gray-600 font-bold text-[16px] mb-8">
            Upload,analyze,and collaborate on documents with your organization{" "}
            <br /> Get instant Ai insights and summaries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <Button size="lg" className="px-8">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button variant="ghost" size="lg" className="px-8 border-gray-200 border-2">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Fetures */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {feature.map((features, index) => (
              <Card key={index} className="border-none shadow-sm">
                <CardHeader>
                  <div className="inline-flex items-center justify-center p-3 bg-blue-50">
                    <div className="text-blue-600">
                      {<features.icon className="w-8 h-8"></features.icon>}
                    </div>
                  </div>
                  <CardTitle>{features.title}</CardTitle>
                  <CardDescription>{features.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* How it works */}
      <section className="py-16">
        <div className="container max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            {" "}
            How It Works
          </h2>
        </div>
        <div className="space-y-4 max-w-md mx-auto">
          {step.map((steps, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-white border rounded-lg"
            >
              <div className="shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center">
                <CheckCircle className="h-5 w-5 text-blue-600"></CheckCircle>
              </div>

              <span className="font-medium">{steps}</span>
            </div>
          ))}
        </div>
      </section>
      {/* CTA */}

      <section className="py-20 bg-linear-to-r form-blue-50 to-indigo-50">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to analyze your documents?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of teams using DocuAI to work smarter with their
            documents.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="px-8">
              Get Started Free
            </Button>
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            No credit card required 14-day free trial
          </p>
        </div>
      </section>
    </>
  );
}
