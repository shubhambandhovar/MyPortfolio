# install necessary packages
install.packages("class")
install.packages("caret")
install.packages("e1071")
install.packages("pROC")
# Load necessary libraries
# Load necessary packages
library(e1071)
library(caret)
library(pROC)

# Load and prepare dataset
df <- read.csv("C:\\Users\\ASUS\\OneDrive\\Desktop\\project\\covid_19_india.csv")
df <- df[complete.cases(df), ]
df <- df[, c("Cured", "Deaths", "Confirmed")]

# Train-test split
set.seed(1)
idx <- sample(1:nrow(df), 0.7 * nrow(df))
train <- df[idx, ]
test <- df[-idx, ]

# Define labels (binary classification based on median of Confirmed cases)
train_lbl <- factor(ifelse(train$Confirmed > median(df$Confirmed), "High", "Low"))
test_lbl <- factor(ifelse(test$Confirmed > median(df$Confirmed), "High", "Low"))

# Train Naive Bayes model
nb_model <- naiveBayes(train[, -3], train_lbl)

# Predict and evaluate
nb_pred <- predict(nb_model, test[, -3])
nb_probs <- predict(nb_model, test[, -3], type = "raw")

# Confusion Matrix
confusionMatrix(nb_pred, test_lbl)

# ROC Curve
roc_curve <- roc(as.numeric(test_lbl) - 1, nb_probs[, 2])
plot(roc_curve, col = "blue", main = "ROC Curve for Naive Bayes on COVID-19 Data")
auc(roc_curve)

