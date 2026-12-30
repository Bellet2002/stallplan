
import React from "react";

interface AvatarProps {
    initials: string;
    imageUrl?: string;
    className?: string;
    size?: "sm" | "md" | "lg";
    backgroundColor?: string;
}

const Avatar: React.FC<AvatarProps> = ({
    initials,
    imageUrl,
    className = "",
    size = "md",
    backgroundColor = "#7cb87a",
}) => {

    const sizeClasses = {
        sm: "h-7 w-7 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
    };

    return (
        <div
            className={`
                relative flex shrink-0 items-center justify-center
                overflow-hidden rounded-full font-semibold
                text-white
                ${sizeClasses[size]}
                ${className}
            `}
            style={{ backgroundColor }}
        >
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={initials}
                    className="h-full w-full object-cover"
                />
            ) : (
                initials
            )}
        </div>
    );
};

export default Avatar;
