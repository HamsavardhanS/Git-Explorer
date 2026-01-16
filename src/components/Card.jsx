const Card = ({ children, className = "" }) => {
    return (
        <div className={`glass-card rounded-2xl overflow-hidden ${className}`}>
            {children}
        </div>
    );
};

export default Card;
